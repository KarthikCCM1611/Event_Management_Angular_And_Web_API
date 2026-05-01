using APIProject.Models;
using System.Text.Json;
using WebAPI.Models;
using JsonSerializer = System.Text.Json.JsonSerializer;

namespace APIProject.Services
{
    public interface IDataService
    {

        List<User> GetUsers();
        List<Event> GetEvents();
        List<EventRegistration> GetEventRegistrations();
        void AddUser(User user);
        void UpdateUser(User user);
        void DeleteUser(User user);
        void AddEvent(Event eventObj);
        void UpdateEvent(Event eventObj);
        void DeleteEvent(Event eventObj);
        int GetRegisteredCountByEventId(string eventId);
        void AddRegistration(EventRegistration eventRegistration);
        void UpdateRegistration(EventRegistration eventRegistration);
        void DeleteRegistration(EventRegistration eventRegistration);
        List<RefreshToken> GetTokens();
        void AddToken(RefreshToken token);
        void SaveToken();
    }

    public class DataService : IDataService
    {
        private readonly string _userFilePath;
        private readonly string _eventFilePath;
        private readonly string _eventRegistrationFilePath;
        private readonly string _tokenFilePath;

        private List<User> _users { get; set; }
        private List<Event> _events { get; set; }
        private List<EventRegistration> _eventRegistrations { get; set; }
        private List<RefreshToken> _tokens { get; set; }

        private readonly object _lock = new();
        private readonly IWebHostEnvironment _hostEnvironment;
        public DataService(IWebHostEnvironment hostEnvironment)
        {
            _hostEnvironment = hostEnvironment;
            var dir = Path.Combine(_hostEnvironment.ContentRootPath, "data/user-data");
            Directory.CreateDirectory(dir);
            _userFilePath = Path.Combine(dir, "users.json");
            if (!File.Exists(_userFilePath)) File.Create(_userFilePath);
            _users = LoadUsers();

            var eventDir = Path.Combine(_hostEnvironment.ContentRootPath, "data/event-data");
            Directory.CreateDirectory(eventDir);
            _eventFilePath = Path.Combine(eventDir, "event.json");
            if (!File.Exists(_eventFilePath)) File.Create(_eventFilePath);
            _events = LoadEvents();

            var eventRegDir = Path.Combine(_hostEnvironment.ContentRootPath, "data/eventReg-data");
            Directory.CreateDirectory(eventRegDir);
            _eventRegistrationFilePath = Path.Combine(eventRegDir, "eventReg.json");
            if (!File.Exists(_eventRegistrationFilePath)) File.Create(_eventRegistrationFilePath);
            _eventRegistrations = LoadEventRegistrations();

            var tokenDir = Path.Combine(_hostEnvironment.ContentRootPath, "data/token-data");
            Directory.CreateDirectory(tokenDir);
            _tokenFilePath = Path.Combine(tokenDir, "token.json");
            if (!File.Exists(_tokenFilePath)) File.Create(_tokenFilePath);
            _tokens = LoadTokens();
        }

        private List<User> LoadUsers()
        {
            try
            {
                var json = File.ReadAllText(_userFilePath);
                return JsonSerializer.Deserialize<List<User>>(json) ?? new List<User>();
            }
            catch
            {
                return new List<User>();
            }
        }

        private List<Event> LoadEvents()
        {
            try
            {
                var json = File.ReadAllText(_eventFilePath);
                return JsonSerializer.Deserialize<List<Event>>(json) ?? new List<Event>();
            }
            catch
            {
                return new List<Event>();
            }
        }

        private List<EventRegistration> LoadEventRegistrations()
        {
            try
            {
                var json = File.ReadAllText(_eventRegistrationFilePath);
                return JsonSerializer.Deserialize<List<EventRegistration>>(json) ?? new List<EventRegistration>();
            }
            catch
            {
                return new List<EventRegistration>();
            }
        }
        private List<RefreshToken> LoadTokens()
        {
            try
            {
                var json = File.ReadAllText(_tokenFilePath);
                return JsonSerializer.Deserialize<List<RefreshToken>>(json) ?? new List<RefreshToken>();
            }
            catch
            {
                return new List<RefreshToken>();
            }
        }

        private void SaveUser()
        {
            var json = JsonSerializer.Serialize(_users, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(_userFilePath, json);
        }

        private void SaveEvent()
        {
            var json = JsonSerializer.Serialize(_events, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(_eventFilePath, json);
        }

        private void SaveEventRegistration()
        {
            var json = JsonSerializer.Serialize(_eventRegistrations, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(_eventRegistrationFilePath, json);
        }

        public List<User> GetUsers()
        {
            return _users;
        }

        public List<Event> GetEvents()
        {
            return _events;
        }

        public List<EventRegistration> GetEventRegistrations()
        {
            return _eventRegistrations;
        }

        public void AddToken(RefreshToken token)
        {
            _tokens.Add(token);
        }

        public void SaveToken()
        {
            var json = JsonSerializer.Serialize(_tokens, new JsonSerializerOptions { WriteIndented = true });
            File.WriteAllText(_tokenFilePath, json);
        }

        public List<RefreshToken> GetTokens()
        {
            return _tokens;
        }

        public void AddUser(User user)
        {
            _users.Add(user);
            SaveUser();
        }

        public void UpdateUser(User user)
        {
            int index = _users.FindIndex(usr => usr.Id == user.Id);
            _users[index] = new User
            {
                Name = user.Name,
                Email = user.Email,
                Password = user.Password,
                PhoneNo = user.PhoneNo,
                City = user.City,
                Role = Role.User
            };
            SaveUser();
        }

        public void DeleteUser(User user)
        {
            _users.Remove(user);
            SaveUser();
        }

        public void AddEvent(Event eventObj)
        {
            _events.Add(eventObj);
            SaveEvent();
        }

        public void UpdateEvent(Event eventObj)
        {
            int index = _events.FindIndex(evt => evt.Id == eventObj.Id);
            _events[index] = new Event
            {
                Id = eventObj.Id,
                Name = eventObj.Name,
                ShortDescription = eventObj.ShortDescription,
                Description = eventObj.Description,
                MaxNoOfParticipants = eventObj.MaxNoOfParticipants,
                StartDate = eventObj.StartDate,
                EndDate = eventObj.EndDate,
            };
            SaveEvent();
        }

        public void DeleteEvent(Event eventObj)
        {
            _events.Remove(eventObj);
            SaveEvent();
        }

        public void AddRegistration(EventRegistration eventRegistration)
        {
            _eventRegistrations.Add(eventRegistration);
            SaveEventRegistration();
        }

        public void UpdateRegistration(EventRegistration eventRegistration)
        {
            int index = _eventRegistrations.FindIndex(evt => evt.Id == eventRegistration.Id);
            _eventRegistrations[index] = new EventRegistration
            {
                Id = eventRegistration.Id,
                EventId = eventRegistration.EventId,
                UserId = eventRegistration.UserId,
                UserName = eventRegistration.UserName,
                Email = eventRegistration.Email,
                CollegeName = eventRegistration.CollegeName,
                RollNo = eventRegistration.RollNo,
                PhoneNo = eventRegistration.PhoneNo,
            };
            SaveEventRegistration();
        }

        public void DeleteRegistration(EventRegistration eventRegistration)
        {
            _eventRegistrations.Remove(eventRegistration);
            SaveEventRegistration();
        }

        public int GetRegisteredCountByEventId(string eventId)
        {
            List<EventRegistration> events = _eventRegistrations.FindAll(evt => evt.EventId == eventId);
            return events.Count();
        }
    }
}
