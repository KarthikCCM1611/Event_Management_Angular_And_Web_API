using APIProject.Models;
using WebAPI.Models;

namespace APIProject.Services
{
    public interface IUser
    {
        ApiResponse<EventRegistration> RegisterEvent(EventRegistration eventRegistrationObj);
        ApiResponse<IEnumerable<MyRegistration>> GetRegistartionsByUserId(string userId);
        ApiResponse<EventRegistration> CancelRegistartion(string userId, string eventId);
    }

    public class UserService : IUser
    {
        private readonly object _lock = new();

        private readonly IDataService _dataService;
        public UserService(IDataService dataService)
        {
            _dataService = dataService;
        }

        public ApiResponse<EventRegistration> RegisterEvent(EventRegistration eventRegistrationObj)
        {
            ApiResponse<EventRegistration> response = new ApiResponse<EventRegistration>();
            try
            {
                lock (_lock)
                {
                    EventRegistration? eventRegistration = _dataService.GetEventRegistrations().
                                                                    FirstOrDefault(reg => reg.EventId == eventRegistrationObj.EventId
                                                                    && reg.UserId == eventRegistrationObj.UserId);
                    if (eventRegistration != null)
                    {
                        response.StatusCode = 404;
                        response.StatusMessage = "You have already registered for this event";
                        return response;
                    }
                    EventRegistration newRegistration = new EventRegistration();
                    newRegistration.EventId = eventRegistrationObj.EventId;
                    newRegistration.UserId = eventRegistrationObj.UserId;
                    newRegistration.UserName = eventRegistrationObj.UserName;
                    newRegistration.Email = eventRegistrationObj.Email;
                    newRegistration.CollegeName = eventRegistrationObj.CollegeName;
                    newRegistration.RollNo = eventRegistrationObj.RollNo;
                    newRegistration.PhoneNo = eventRegistrationObj.PhoneNo;
                    _dataService.AddRegistration(newRegistration);
                    response.StatusCode = 200;
                    response.StatusMessage = "Event Registration sucess";
                    response.Data = newRegistration;
                }
            }
            catch (Exception ex)
            {
                response.StatusCode = 100;
                response.StatusMessage = $"Error registering the event. Message: {ex.Message}";
            }
            return response;
        }

        public ApiResponse<IEnumerable<MyRegistration>> GetRegistartionsByUserId(string userId)
        {
            ApiResponse<IEnumerable<MyRegistration>> response = new ApiResponse<IEnumerable<MyRegistration>>();
            try
            {
                lock (_lock)
                {
                    List<EventRegistration> eventRegistrations = _dataService.GetEventRegistrations().
                                                                    FindAll(reg => reg.UserId == userId);
                    IEnumerable<MyRegistration> myRegistrations = from reg in eventRegistrations
                                                                  join e in _dataService.GetEvents() on reg.EventId equals e.Id
                                                                  select new MyRegistration
                                                                  {
                                                                      RegistartionId = reg.Id,
                                                                      EventId = e.Id,
                                                                      EventName = e.Name,
                                                                      UserName = reg.UserName,
                                                                      CollegeName = reg.CollegeName,
                                                                      RollNo = reg.RollNo,
                                                                      PhoneNo = reg.PhoneNo,
                                                                      StartDate = e.StartDate,
                                                                      EndDate = e.EndDate,
                                                                      EventStatus = DateTime.UtcNow < e.StartDate ? EventStatus.Upcoming :
                                                                                DateTime.UtcNow <= e.EndDate ? EventStatus.Ongoing :
                                                                                EventStatus.Completed
                                                                  };

                    response.Data = myRegistrations;
                    response.StatusCode = 200;
                    response.StatusMessage = "Get event registrations by userId";
                }
            }
            catch (Exception ex)
            {
                response.StatusCode = 100;
                response.StatusMessage = $"Error getting the event by userId. Message: {ex.Message}";
            }
            return response;
        }
        public ApiResponse<EventRegistration> CancelRegistartion(string userId, string eventId)
        {
            ApiResponse<EventRegistration> response = new ApiResponse<EventRegistration>();
            try
            {
                lock (_lock)
                {
                    EventRegistration? eventRegistration = _dataService.GetEventRegistrations().
                                                                    FirstOrDefault(reg => reg.EventId == eventId
                                                                    && reg.UserId == userId);
                    if (eventRegistration == null)
                    {
                        response.StatusCode = 404;
                        response.StatusMessage = "User with provided event not found";
                        return response;
                    }
                    _dataService.DeleteRegistration(eventRegistration);
                    response.StatusCode = 200;
                    response.StatusMessage = "Event cancelled Successfully";
                }
            }
            catch (Exception ex)
            {
                response.StatusCode = 100;
                response.StatusMessage = $"Error cancelling the event. Message: {ex.Message}";
            }
            return response;
        }

    }
}
