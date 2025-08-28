using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessDataModel.EntityBase
{
    public class BaseEntity
    {
        public int userid { get; set; }
        //public string macaddress { get; set; }
        //public string ipaddress { get; set; }
        //public string osname { get; set; }
        //public string devicename { get; set; }
        public Guid? adloginid { get; set; }
    }
}
