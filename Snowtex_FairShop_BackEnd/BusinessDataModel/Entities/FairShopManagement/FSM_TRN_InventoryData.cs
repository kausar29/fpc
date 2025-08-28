using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
   public class FSM_TRN_InventoryData
    {
        public long Id { get; set; }
        public long RequisitionId { get; set; }
        public long MemberShipId { get; set; }
        public int ItemId { get; set; }
        public int StoreId { get; set; }
        public int LocationMappingId { get; set; }
        public DateTime TransactionDate { get; set; }
        public int IsOpening { get; set; }
        public int TransactionTypeId { get; set; }

        public decimal Quantity { get; set; }
        public decimal Rate { get; set; }
        public decimal LocalRate { get; set; }
        public DateTime CreatedDate { get; set; }

        public int Active { get; set; }
        public int? CreatedBy { get; set; }
        public DateTime? CreatedOn { get; set; }
        public int? LastModifiedBy { get; set; }
        public DateTime? LastModifiedOn { get; set; }
        public int SsOgNo { get; set; }
        public string Comments { get; set; }
    }
}
