using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
   public class fsm_sales_rates : BaseEntry_WithOutID
    {
        public int id { get; set; }
        public int itemid { get; set; }
        public int storeid { get; set; }
        public int locationmappingid { get; set; }
        public DateTime effectivedate { get; set; }
        public TimeSpan? effectivetime { get; set; }
        public decimal rate { get; set; }
        public decimal discountamount { get; set; }
        public int discounttype { get; set; }
        public decimal localrate { get; set; }

        public string itemname { get; set; }
        public string storename { get; set; }
        public string locationname { get; set; }
        public string discounttypemode { get; set; }


        //public int? active { get; set; }

        //public DateTime? createdon { get; set; }

        //public DateTime? lastmodifiedon { get; set; }

        //public int? ssogno { get; set; }

        //public string comments { get; set; }
    }
}
