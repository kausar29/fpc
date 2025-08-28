using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.EntityBase
{
    public class Input_Output_Vm
    {
        public int id { get; set; }
        public string result { get; set; }
        public long referid { get; set; }
        public decimal balance { get; set; }
        public string jesonMessage { get; set; } 
    }
}
