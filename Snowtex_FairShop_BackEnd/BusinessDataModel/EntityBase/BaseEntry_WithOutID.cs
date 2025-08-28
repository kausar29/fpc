using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.EntityBase
{
    public class BaseEntry_WithOutID
    {
        public int userid { get; set; }
        public Guid? adloginid { get; set; }
        public string comments { get; set; }
        public int active { get; set; }
        public int ssogno { get; set; }

        public DateTime? createdon { get; set; }

        public DateTime? lastmodifiedon { get; set; }
    }
}
