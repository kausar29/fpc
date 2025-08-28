using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessDataModel.Entities.Security
{
    public class sec_sa_menuEntity : BaseEntity
    {

        public int? id { get; set; }

        public string menuname { get; set; }

        public string bnmenu { get; set; }

        public string menuurl { get; set; }

        public string menutitle { get; set; }

        public string menuicon { get; set; }

        public int? serialno { get; set; }

        public int? menureferid { get; set; }

        public string parentmenuname { get; set; }
        public string menupositionname { get; set; }

        public int? menupositionid { get; set; }

        public int? menutypeid { get; set; }

        public int? active { get; set; }

        public DateTime? createdon { get; set; }

        public DateTime? lastmodifiedon { get; set; }

        public int? ssogno { get; set; }

        public string comments { get; set; }

        public string parentmenu { get; set; }


        public List<sec_sa_menuactionEntity> actionlist{ get; set; }
    }
}