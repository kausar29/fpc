using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using BusinessDataModel.EntityBase;


namespace BusinessDataModel.Entities.FairShopManagement.Setup
{
   public class fsm_common_info : BaseEntry_WithOutID
    {
        public int id { get; set; }
        public string name { get; set; }
        public string bnname { get; set; }
        public string shortname { get; set; }
        public string bnshortname { get; set; }
        public string parentname { get; set; }
        public string code { get; set; }
        public string barcode { get; set; }
        public int parentid { get; set; }
        public int calculatedoperator { get; set; }
        public decimal calculatedvalue { get; set; }
        public decimal weight { get; set; }

        public string calculatedoperatorname { get; set; }

        public int hierarchyid { get; set; }
        public string powername { get; set; }
        public int mesurementunitid { get; set; }
        public string mesurementunitname { get; set; }
        public string itemspecification { get; set; }
        public int serialno { get; set; }
        public int storeid { get; set; }
        public int debitorcredit { get; set; }
        public bool includingemployee { get; set; }
        public int? itemgroupid { get; set; }
        public string itemgroupname { get; set; }

        public string remarks { get; set; }
        public string base64imagedata { get; set; }  
        public int isNotBalaceReduce { get; set; }
        public int isDirectSale { get; set; } 
    }
}
