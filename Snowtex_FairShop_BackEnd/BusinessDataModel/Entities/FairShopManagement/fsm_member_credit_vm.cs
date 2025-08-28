using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
    public class fsm_member_credit_vm : BaseEntry_WithOutID
    {
        public long id { get; set; }
        public long memberid { get; set; }
        public string membershipno { get; set; }
        public string mobilenumber { get; set; }
        public string membername { get; set; }
        public DateTime doj { get; set; }
        public string address { get; set; }
        public string designationname { get; set; }
        public string departmentname { get; set; }
        public string sectionname { get; set; }
        public string subsectionname { get; set; }
        public string unitname { get; set; }
        public int paymentmode { get; set; }
        public int issalary { get; set; }
        public decimal balance { get; set; }
        public decimal dueamount { get; set; }
        public int locked { get; set; }
    }
    public class fsm_member_balance_history_vm : BaseEntry_WithOutID
    {
        public long id { get; set; }
        public int year { get; set; }
        public string month { get; set; }
        public decimal balance { get; set; }
        public string lockedstatus { get; set; }
        public DateTime? Lockeddate { get; set; }
        public int balancetype { get; set; }
        public string openingstatus { get; set; }
        public string deductstatus { get; set; }
        public string behaviour { get; set; }
    }
}
