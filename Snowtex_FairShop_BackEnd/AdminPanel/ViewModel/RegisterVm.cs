using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.ViewModel
{
    public class RegisterVm
    {
        public int Id { get; set; }
        public string UserName { get; set; }
        public string FullName { get; set; }
        public string EmployeeCode { get; set; }
        public string Password { get; set; }
        public DateTime Doj { get; set; }
        public string Department { get; set; }
        public string Section { get; set; }
        public string Photo { get; set; }
    }
}
