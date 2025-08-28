using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessDataModel.Entities.Setup
{
   public class sec_bu_lineEntity : BaseEntity
    {
        public int? id { get; set; }
		public string linename { get; set; }
		public string linenamealias1 { get; set; }
		public string linenamealias2 { get; set; }
		public string linenamealias3 { get; set; }
		public string remarks { get; set; }
		public int? hierarchyid { get; set; }
		public int? active { get; set; }
		public DateTime? createdon { get; set; }
		public DateTime? lastmodifiedon { get; set; }
		public int? ssogno { get; set; }
		public string comments { get; set; }
	}
}
