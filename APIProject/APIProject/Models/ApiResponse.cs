using APIProject.Models;

namespace WebAPI.Models
{
    public class ApiResponse<T>
    {
        public int StatusCode { get; set; }
        public string StatusMessage { get; set; } = String.Empty;
        public T Data { get; set; } = default;
    }
}
