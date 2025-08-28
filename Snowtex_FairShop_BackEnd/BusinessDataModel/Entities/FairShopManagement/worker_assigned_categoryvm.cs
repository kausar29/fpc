using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.FairShopManagement
{
    public class worker_assigned_categoryvm : BaseEntry_WithOutID
    {
        public int id { get; set; }
        public int companynameid { get; set; }
        public int categoryId { get; set; }
        public string companyname { get; set; }
        public string categoryshortname { get; set; }
    }
}
