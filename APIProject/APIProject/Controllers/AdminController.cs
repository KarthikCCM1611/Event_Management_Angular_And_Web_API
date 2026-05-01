using APIProject.Models;
using APIProject.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WebAPI.Models;

namespace APIProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class AdminController : ControllerBase
    {
        private readonly IAdmin _adminSrc;
        public AdminController(IAdmin adminSrc)
        {
            _adminSrc = adminSrc;
        }

        [HttpPost("CreateEvent")]
        public ApiResponse<Event> CreateEvent(Event eventObj)
        {
            return _adminSrc.CreateEvent(eventObj);
        }

        [HttpPut("UpdateEvent")]
        public ApiResponse<Event> UpdateEvent(Event eventObj)
        {
            return _adminSrc.UpdateEvent(eventObj);
        }

        [HttpDelete("DeleteEvent")]
        public ApiResponse<Event> DeleteEvent(string id)
        {
            return _adminSrc.DeleteEvent(id);
        }

        [HttpGet("GetAllUsersByEventId")]
        public ApiResponse<List<EventRegistration>> GetAllUsersByEventId(string eventId)
        {
            return _adminSrc.GetAllUsersByEventId(eventId);
        }

        [HttpGet("GetAllRegistrations")]
        public ApiResponse<List<EventRegistration>> GetAllRegistrations()
        {
            return _adminSrc.GetAllRegistrations();
        }
    }
}
