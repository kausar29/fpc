using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities
{
    public class JwtSettings
    {
        public string Key { get; set; }
        public IEnumerable<string> Issuer { get; set; } // This should be an IEnumerable<string>
        public string Audience { get; set; }
    }
}
