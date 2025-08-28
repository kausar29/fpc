using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
    public class InvoiceinfoVm
    {
        public long id { get; set; }
        public int deliveryslipno { get; set; }
        public string invoicenumber { get; set; }
        public string membershipno { get; set; }
        public string empcode { get; set; }
        public string membername { get; set; }
        public string mobilenumber { get; set; }
        public string address { get; set; }
        public decimal discountamount { get; set; }
        public decimal paidamount { get; set; }
        public decimal dueamount { get; set; }
        public decimal changeamount { get; set; }
        public decimal totalamount { get; set; }
        public string paymentmode { get; set; }
        public string transactiontypename { get; set; }
        public int completed { get; set; }
        public DateTime? deliverydate { get; set; }
        public int transactiontype { get; set; }
        public DateTime transactiondate { get; set; }
        public DateTime? confirmdate { get; set; }
        public int requisitiontype { get; set; }
        public string deliverypoint { get; set; }
        public string lockermame { get; set; }
        public int lockerid { get; set; }
        public int locationmappingid { get; set; }
       // public string binmame { get; set; }
        public int confirmby { get; set; }
        public int storeid { get; set; }
        public long membershipid { get; set; }
        public int membertype { get; set; }
        public int? returnyesno { get; set; }
        public decimal? processingcost { get; set; }
        public int? itemgroupid { get; set; }
        public int? approval { get; set; }
        public string itemgroupname { get; set; }
        //public int? salaryyesno { get; set; }
        public long? payrollid { get; set; }
        public int? payrollconnectid { get; set; }
        public decimal? balance { get; set; } 
        public string CurrentStatus { get; set; }
        public List<transaction_details_vm> DataList { get; set; }

    }
}
