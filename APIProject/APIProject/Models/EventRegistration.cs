using System.ComponentModel.DataAnnotations;

namespace APIProject.Models
{
    public class EventRegistration
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        [Required]
        public string EventId { get; set; } = string.Empty;
        [Required]
        public string UserId { get; set; } = string.Empty;
        [Required]
        public string UserName { get; set; } = string.Empty;
        [Required]
        public string Email { get; set; } = string.Empty;
        [Required]
        public string CollegeName { get; set; } = string.Empty;
        [Required]
        public string RollNo { get; set; } = string.Empty;
        [Required]
        public string PhoneNo { get; set; } = string.Empty;
    }
}