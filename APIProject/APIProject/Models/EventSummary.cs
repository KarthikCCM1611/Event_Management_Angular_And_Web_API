using System.ComponentModel.DataAnnotations;

namespace APIProject.Models
{
    public class EventSummary : Event
    {
        // Derived fields (calculated)
        public bool IsCompleted => DateTime.UtcNow > EndDate;
        public EventStatus Status =>
            DateTime.UtcNow < StartDate ? EventStatus.Upcoming :
            DateTime.UtcNow <= EndDate ? EventStatus.Ongoing :
            EventStatus.Completed;
        public int RegisteredCount { get; set; }
    }

    public enum EventStatus
    {
        Upcoming = 1,
        Ongoing = 2,
        Completed = 3
    }
}