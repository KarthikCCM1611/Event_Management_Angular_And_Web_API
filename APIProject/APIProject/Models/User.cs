using System.ComponentModel.DataAnnotations;

namespace APIProject.Models
{
    public class User
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        [Required]
        public string Name { get; set; } = string.Empty;
        [Required]
        public string Email { get; set; } = string.Empty;
        [Required]
        public string Password { get; set; } = string.Empty;
        [Required]
        public string PhoneNo { get; set; } = string.Empty;
        [Required]
        public string City { get; set; } = string.Empty;
        public Role Role { get; set; } = Role.User;
    }

    public enum Role
    {
        Admin,
        User
    }
}