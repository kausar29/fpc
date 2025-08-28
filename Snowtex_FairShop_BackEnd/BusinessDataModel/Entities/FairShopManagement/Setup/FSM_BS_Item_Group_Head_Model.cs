using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement.Setup
{
    public class FSM_BS_Item_Group_Head_Model : BaseEntry_WithOutID
    {
      public int Id { get; set; }
      public string GroupName { get; set; }
      public decimal OrderQty { get; set; } 
      public int ItemGroupId { get; set; }  
      public int MaxOrderTime { get; set; }   
      public List<Type_FSM_BS_Item_Group_Details> Group_Details { get; set; } 
    }

    public class  Type_FSM_BS_Item_Group_Details
    {
        public int Item_Group_HeadId { get; set; }
        public int ItemId { get; set; }
    }
    public class FSM_BS_Item_Group_Details_Model : BaseEntry_WithOutID
    {

        public int Id { get; set; }
        public int Item_Group_HeadId { get; set; }
        public int ItemId { get; set; }
    }

    public class ItemData
    {
        public int Id { get; set; }
        public string ItemNames { get; set; }
        public string ImageUrl { get; set; }
        public int CurrentBalance { get; set; }
        public decimal ItemsRate { get; set; }
        public int Count { get; set; }
        public string ImageBase64 { get; set; } 
    }


}
