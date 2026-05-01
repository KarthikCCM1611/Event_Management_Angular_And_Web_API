using APIProject.Models;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Hosting;
using Microsoft.Win32;
using Newtonsoft.Json;
using System.Text.Json;
using WebAPI.Models;
using JsonSerializer = System.Text.Json.JsonSerializer;

namespace APIProject.Services
{
    public interface IAdmin
    {

        ApiResponse<Event> CreateEvent(Event eventObj);
        ApiResponse<Event> UpdateEvent(Event eventObj);
        ApiResponse<Event> DeleteEvent(string id);
        ApiResponse<List<EventRegistration>> GetAllUsersByEventId(string eventId);
        ApiResponse<List<EventRegistration>> GetAllRegistrations();
    }

    public class AdminService : IAdmin
    {
        private readonly object _lock = new();

        private readonly IDataService _dataService;
        public AdminService(IDataService dataService)
        {
            _dataService = dataService;
        }

        public ApiResponse<Event> CreateEvent(Event eventObj)
        {
            ApiResponse<Event> response = new ApiResponse<Event>();
            try
            {
                lock (_lock)
                {
                    List<Event> events = _dataService.GetEvents();
                    Event? existingEvent = events.FirstOrDefault(evt => evt.Name == eventObj.Name);
                    if (existingEvent != null)
                    {
                        response.StatusCode = 409;
                        response.StatusMessage = "Event already exist";
                        return response;
                    }
                    Event newEvent = new Event();
                    newEvent.Name = eventObj.Name;
                    newEvent.ShortDescription = eventObj.ShortDescription;
                    newEvent.Description = eventObj.Description;
                    newEvent.MaxNoOfParticipants = eventObj.MaxNoOfParticipants;
                    newEvent.StartDate = eventObj.StartDate;
                    newEvent.EndDate = eventObj.EndDate;
                    _dataService.AddEvent(newEvent);
                    response.Data = newEvent;
                    response.StatusCode = 200;
                    response.StatusMessage = "Event Created Successfully";
                }
            }
            catch (Exception ex)
            {
                response.StatusCode = 100;
                response.StatusMessage = $"Error creating the event. Message: {ex.Message}";
            }
            return response;
        }

        public ApiResponse<Event> UpdateEvent(Event eventObj)
        {
            ApiResponse<Event> response = new ApiResponse<Event>();
            try
            {
                lock (_lock)
                {
                    List<Event> events = _dataService.GetEvents();
                    int index = events.FindIndex(evt => evt.Id == eventObj.Id);
                    if (index == -1)
                    {
                        response.StatusCode = 404;
                        response.StatusMessage = "Event doesn't exist";
                        return response;
                    }
                    _dataService.UpdateEvent(eventObj);
                    response.Data = eventObj;
                    response.StatusCode = 200;
                    response.StatusMessage = "Event Updated Successfully";
                }
            }
            catch (Exception ex)
            {
                response.StatusCode = 100;
                response.StatusMessage = $"Error updating the event. Message: {ex.Message}";
            }
            return response;
        }

        public ApiResponse<Event> DeleteEvent(string id)
        {
            ApiResponse<Event> response = new ApiResponse<Event>();
            try
            {
                lock (_lock)
                {
                    List<Event> events = _dataService.GetEvents();
                    Event? eventData = events.FirstOrDefault(x => x.Id == id);
                    if (eventData == null)
                    {
                        response.StatusCode = 404;
                        response.StatusMessage = "Event doesn't exist";
                        return response;
                    }
                    _dataService.DeleteEvent(eventData);
                    response.StatusCode = 200;
                    response.StatusMessage = "Event Deleted Successfully";
                }
            }
            catch (Exception ex)
            {
                response.StatusCode = 100;
                response.StatusMessage = $"Error deleting the event. Message: {ex.Message}";
            }
            return response;
        }

        public ApiResponse<List<EventRegistration>> GetAllUsersByEventId(string eventId)
        {
            ApiResponse<List<EventRegistration>> response = new ApiResponse<List<EventRegistration>>();
            try
            {
                lock (_lock)
                {
                    List<EventRegistration> allRegistrations = _dataService.GetEventRegistrations();
                    List<EventRegistration> evtRegistrations = allRegistrations.FindAll(evt => evt.Id == eventId);
                    if (evtRegistrations == null)
                    {
                        response.StatusCode = 404;
                        response.StatusMessage = $"No Users Registered for ${eventId} event";
                        return response;
                    }
                    response.Data = evtRegistrations;
                    response.StatusCode = 200;
                    response.StatusMessage = "Get all users by event id Success";
                }
            }
            catch (Exception ex)
            {
                response.StatusCode = 100;
                response.StatusMessage = $"Error getting the users by event id. Message: {ex.Message}";
            }
            return response;
        }

        public ApiResponse<List<EventRegistration>> GetAllRegistrations()
        {
            ApiResponse<List<EventRegistration>> response = new ApiResponse<List<EventRegistration>>();
            try
            {
                lock (_lock)
                {
                    List<EventRegistration> allRegistrations = _dataService.GetEventRegistrations();
                    if (allRegistrations == null)
                    {
                        response.StatusCode = 404;
                        response.StatusMessage = $"No Registratons Found";
                        return response;
                    }
                    response.Data = allRegistrations;
                    response.StatusCode = 200;
                    response.StatusMessage = "Get all registartions Success";
                }
            }
            catch (Exception ex)
            {
                response.StatusCode = 100;
                response.StatusMessage = $"Error getting the registartions. Message: {ex.Message}";
            }
            return response;
        }
    }
}
