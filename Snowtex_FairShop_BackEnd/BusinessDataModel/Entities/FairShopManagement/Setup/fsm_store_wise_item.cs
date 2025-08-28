using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement.Setup
{
   public class fsm_store_wise_item: BaseEntry_WithOutID
    {
        public int id { get; set; }
        public int serialno { get; set; }
        public int itemid { get; set; }
        public int storeid { get; set; }
        public int mesurementunitid { get; set; }
        public int locationmappingid { get; set; }
        public int inventory_qty { get; set; }
        public int distributed_qty { get; set; }
        public string itemname { get; set; }
        public string name { get; set; }
        public string storename { get; set; }
        public string mesurementunitname { get; set; }
    }
}
