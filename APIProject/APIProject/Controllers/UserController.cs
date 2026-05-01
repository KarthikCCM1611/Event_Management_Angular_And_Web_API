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
    public class UserController : ControllerBase
    {
        private readonly IUser _userSrc;
        public UserController(IUser userSrc)
        {
            _userSrc = userSrc;
        }

        [HttpPost("RegisterEvent")]
        public ApiResponse<EventRegistration> RegisterEvent(EventRegistration eventRegistrationObj)
        {
            return _userSrc.RegisterEvent(eventRegistrationObj);
        }

        [HttpGet("GetRegistartionsByUserId")]
        public ApiResponse<IEnumerable<MyRegistration>> GetRegistartionsByUserId(string userId)
        {
            return _userSrc.GetRegistartionsByUserId(userId);
        }

        [HttpDelete("CancelRegistartion")]
        public ApiResponse<EventRegistration> CancelRegistartion(string userId, string eventId)
        {
            return _userSrc.CancelRegistartion(userId, eventId);
        }
    }
}
