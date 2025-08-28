using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
    public class transaction_vm : BaseEntry_WithOutID
    {
        public long id { get; set; }
        public int storeid { get; set; }
        public int locationid { get; set; }
        public string srsno { get; set; }
        public int transactiontype { get; set; }
        public int requistiontype { get; set; }
        public DateTime? transactiondate { get; set; }
        public long memberid { get; set; }
        public string membershipno { get; set; }
        public string mobilenumber { get; set; }
        public string membername { get; set; }
        public string address { get; set; }
         public long? otpreferid { get; set; }
        public int membertype { get; set; }
        //public int? companyid { get; set; }
        public int paymentmode { get; set; }
        public decimal memberbalance { get; set; }
        public decimal totalamount { get; set; }
        public decimal paidamount { get; set; }
        public decimal dueamount { get; set; }
        public decimal discountamount { get; set; }
        //public decimal? processingcost { get; set; }
        public int completed { get; set; }
        public int adminyesno { get; set; }
        public int? itemgroupid { get; set; }
       // public int? salaryyesno { get; set; }
        public long? payrollid { get; set; }
        public int? payrollconnectid { get; set; }
        public virtual List<transaction_details_vm> DataList { get; set; }
        public int orderfrom { get; set; } = 0;   
    }
    public class transaction_details_vm
    {
        public long id { get; set; }
        public int itemid { get; set; }
        public string barcode { get; set; }
        public string itemcode { get; set; }
        public string itemname { get; set; }
        public string itemdescription { get; set; }
        public string weightremarks { get; set; }
        public decimal weight { get; set; }
        public decimal salerate { get; set; }
        public decimal localrate { get; set; }
        public decimal quantity { get; set; }
        public decimal requestedqty { get; set; }
        public decimal discount { get; set; }
        public decimal discountamount { get; set; }
        public decimal amount { get; set; }
    }

    public class item_add_delete_vm : BaseEntry_WithOutID  
    {
        public long id { get; set; }
        public long requisitionid { get; set; } 
        public int itemid { get; set; }
        public string barcode { get; set; }
        public string itemcode { get; set; }
        public string itemname { get; set; }
        public string itemdescription { get; set; }
        public string weightremarks { get; set; }
        public decimal weight { get; set; }
        public decimal salerate { get; set; }
        public decimal localrate { get; set; }
        public decimal quantity { get; set; }
        public decimal requestedqty { get; set; }
        public decimal discount { get; set; }
        public decimal discountamount { get; set; }
        public decimal amount { get; set; }
        //head 
        public int storeid { get; set; }
        public int locationid { get; set; }
        public int transactiontype { get; set; }
        public int requistiontype { get; set; }
        public long memberid { get; set; }
    }


    public class InvoiceSummaryMessage 
    {
        public int Id { get; set; }
        public int InvoiceNumber { get; set; }
        public int TotalItem { get; set; }
        public decimal TotalAmount { get; set; }
        public string Description { get; set; }
    }
 



}
