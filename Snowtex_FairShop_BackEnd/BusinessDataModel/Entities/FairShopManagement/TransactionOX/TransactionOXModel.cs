using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement.TransactionOX
{
    public class TransactionOXItemModel 
    {
        public int  id { get; set; }
        public string  itemCode { get; set; }
        public string itemName { get; set; }
        public string itemDesc { get; set; } 
        public decimal  quantity { get; set; }
        public decimal salesRate { get; set; }
        public decimal localRate { get; set; }
        public string image { get; set; }
        public string driveAddress { get; set; } 
    } 
    public class TransactionOXModel
    {
        public int id { get; set; }
        public int itemId { get; set; }
        public int locationId { get; set; }
        public string itemDesc { get; set; } 
        public decimal quantity { get; set; }
        public decimal salesRate { get; set; }
        public decimal localRate { get; set; }
        public long membershipId { get; set; }
        public int memberType { get; set; }
        public long payrollId { get; set; }
        public int payrollConnectionId { get; set; } 
        public string mobileNumber { get; set; }
        public string address { get; set; }
        public string invoiceNumber { get; set; }
        public string driveAddress { get; set; }
        public int userid { get; set; }
        public Guid? adloginid { get; set; }


    }
}
