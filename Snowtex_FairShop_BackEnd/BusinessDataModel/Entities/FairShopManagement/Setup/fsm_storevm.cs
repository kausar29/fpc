using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement.Setup
{
    public class fsm_storevm : BaseEntry_WithOutID
    {
        public int? id { get; set; }
        public string groupcode { get; set; }
        public string storeshortname { get; set; }
        public string storename { get; set; }
        public string storebnname { get; set; }
        public string storeaddress { get; set; }
        public string storebnaddress { get; set; }
        public string storemobileno { get; set; }
        public string storephoneno { get; set; }
        public string storeemailid { get; set; }
        public string storewebsite { get; set; }
        public string storelogo { get; set; }
        public DateTime lockdate { get; set; }
        public DateTime jointdate { get; set; }
        public Nullable<DateTime> terminatedate { get; set; }
        public string parentname { get; set; }
        public int parentid { get; set; }
        public int hierarchyid { get; set; }
        public string powername { get; set; }
    }
}
