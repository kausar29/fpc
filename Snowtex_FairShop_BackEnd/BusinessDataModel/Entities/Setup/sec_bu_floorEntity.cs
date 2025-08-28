using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessDataModel.Entities.Setup
{
   public class sec_bu_floorEntity : BaseEntity
    {
        public int? id { get; set; }
		public string floorname { get; set; }
		public string floornamealias1 { get; set; }
		public string floornamealias2 { get; set; }
		public string floornamealias3 { get; set; }
		public string remarks { get; set; }
		public int? hierarchyid { get; set; }
		public int? active { get; set; }
		public DateTime? createdon { get; set; }
		public DateTime? lastmodifiedon { get; set; }
		public int? ssogno { get; set; }
		public string comments { get; set; }
	}
}
