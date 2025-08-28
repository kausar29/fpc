using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
    public class BillGenerateModel
    {
        public long Id { get; set; }
        public string MemberName { get; set; }
        public int StoreId { get; set; }
        public string StoreName { get; set; }
        public string ShortName { get; set; }
        public string StoreAddress { get; set; } 
        public string DeliverySlipNo { get; set; }
        public string VoucherNo { get; set; } 
        public DateTime TransactionDate { get; set; }
        public string strTransactionDate { get; set; } 
        public string strCreatedOn { get; set; } 
        public string CreatedBy { get; set; }  
        public DateTime? DeliveryDate { get; set; }
        public int TransactionType { get; set; }
        public string TransactionTypeName { get; set; }
        public int RequisitionType { get; set; }
        public decimal TotalAmount { get; set; }
        public decimal DiscountAmount { get; set; }
        public string MobileNumber { get; set; }
        public string Address { get; set; }
        public decimal Amount { get; set; }
        public decimal Sales { get; set; }
        public decimal SalesReturn { get; set; }
        public decimal Balance { get; set; } 
        public bool IsSelect { get; set; } 
        public int Approval { get; set; }  
    }
}
