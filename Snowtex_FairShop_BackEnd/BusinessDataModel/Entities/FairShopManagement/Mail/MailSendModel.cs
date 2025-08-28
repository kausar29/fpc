using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement.Mail
{
    public class MailSendModel
    {
        public string subject { get; set; }

        private string? _from;
        public string? from
        {
            get => string.IsNullOrEmpty(_from) ? "kamrul6865@gmail.com" : _from;
            set => _from = value;
        }

        private string? _cpwd;
        public string? cpwd
        {
            get => string.IsNullOrEmpty(_cpwd) ? "iuge jikp imyh pumc" : _cpwd;
            set => _cpwd = value;
        }
        public string to { get; set; }
        public string cc { get; set; }
        public string bcc { get; set; }
        public string mailbodyHtml { get; set; }
        public List<string> filepath { get; set; }
        public List<string> fileUrl { get; set; } 

    }

    //string mobilenumber, string mgsTxt, int userId = 0

    public class MessageSendModel 
    {
        public string mobilenumber { get; set; }
        public string mgsTxt { get; set; }
        public string userId { get; set; }
    }
}
