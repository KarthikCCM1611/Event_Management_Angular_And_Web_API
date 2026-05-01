using APIProject.Models;
using WebAPI.Models;

namespace APIProject.Services
{
    public interface IMaster
    {
        ApiResponse<List<EventSummary>> GetAllEvents();
        ApiResponse<EventSummary> GetEventById(string eventId);
    }

    public class MasterService : IMaster
    {
        private readonly object _lock = new();
        private readonly IDataService _dataService;
        public MasterService(IDataService dataService)
        {
            _dataService = dataService;
        }
        public ApiResponse<List<EventSummary>> GetAllEvents()
        {
            ApiResponse<List<EventSummary>> response = new ApiResponse<List<EventSummary>>();
            try
            {
                List<Event> events = _dataService.GetEvents();
                List<EventSummary> eventSummaries = events.Select(e => new EventSummary
                {
                    Id = e.Id,
                    Name = e.Name,
                    ShortDescription = e.ShortDescription,
                    Description = e.Description,
                    MaxNoOfParticipants = e.MaxNoOfParticipants,
                    StartDate = e.StartDate,
                    EndDate = e.EndDate,
                    RegisteredCount = _dataService.GetRegisteredCountByEventId(e.Id)
                }).ToList();

                response.StatusCode = 200;
                response.StatusMessage = "Events Fetched Successfully";
                response.Data = eventSummaries;
                return response;
            }
            catch (Exception ex)
            {
                response.StatusCode = 400;
                response.StatusMessage = ex.Message;
                return response;
            }
        }

        public ApiResponse<EventSummary> GetEventById(string eventId)
        {
            ApiResponse<EventSummary> response = new ApiResponse<EventSummary>();
            try
            {
                List<Event> events = _dataService.GetEvents();
                Event? eventData = events.FirstOrDefault(evt => evt.Id == eventId);
                if (eventData == null)
                {
                    response.StatusCode = 404;
                    response.StatusMessage = $"Event Not Found";
                    response.Data = null;
                }
                EventSummary eventSummary = new EventSummary
                {
                    Id = eventData.Id,
                    Name = eventData.Name,
                    ShortDescription = eventData.ShortDescription,
                    Description = eventData.Description,
                    MaxNoOfParticipants = eventData.MaxNoOfParticipants,
                    StartDate = eventData.StartDate,
                    EndDate = eventData.EndDate,
                    RegisteredCount = _dataService.GetRegisteredCountByEventId(eventData.Id)
                };
                response.StatusCode = 200;
                response.StatusMessage = $"Event fetched successfully";
                response.Data = eventSummary;
                return response;
            }
            catch (Exception ex)
            {
                response.StatusCode = 400;
                response.StatusMessage = ex.Message;
                return response;
            }
        }
    }
}
