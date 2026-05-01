namespace APIProject.Models
{
    public class MyRegistration
    {
        public string RegistartionId { get; set; } = Guid.NewGuid().ToString();
        public string EventId { get; set; } = string.Empty;
        public string EventName { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public string CollegeName { get; set; } = string.Empty;
        public string RollNo { get; set; } = string.Empty;
        public string PhoneNo { get; set; } = string.Empty;
        public EventStatus EventStatus { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
    }
}