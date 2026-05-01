using APIProject.Models;
using APIProject.Services;
using Microsoft.AspNetCore.Mvc;
using WebAPI.Models;

namespace APIProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MasterController : ControllerBase
    {
        private readonly IMaster _masterSrc;
        public MasterController(IMaster masterSrc)
        {
            _masterSrc = masterSrc;
        }
        [HttpGet("GetAllEvents")]
        public ApiResponse<List<EventSummary>> GetAllEvents()
        {
            return _masterSrc.GetAllEvents();
        }
        [HttpGet("GetEventById")]
        public ApiResponse<EventSummary> GetEventById(string eventId)
        {
            return _masterSrc.GetEventById(eventId);
        }
    }
}
