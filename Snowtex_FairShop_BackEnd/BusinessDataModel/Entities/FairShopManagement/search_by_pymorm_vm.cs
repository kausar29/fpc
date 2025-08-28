using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
    public class search_by_pymorm_vm : BaseEntry_WithOutID
    {
        public int id { get; set; }
        public int year { get; set; }
        public int month { get; set; }
        public bool allyesno { get; set; }
        public virtual List<fsm_member_credit_vm> DataList { get; set; }
    }
}
