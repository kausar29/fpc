using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
  public  class FSM_Sms_Send_Vm
    {
        public string token { get; set; }
        public string to { get; set; }
        public string message { get; set; }
    }
}
