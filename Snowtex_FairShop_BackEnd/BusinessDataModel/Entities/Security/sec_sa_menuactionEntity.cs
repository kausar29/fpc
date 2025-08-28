using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessDataModel.Entities.Security
{
    public class sec_sa_menuactionEntity : BaseEntity
    {

        public int? id { get; set; }
        public int? actionid { get; set; }

        public string actionname { get; set; }

        public string routename { get; set; }

        public int? active { get; set; }

        public DateTime? createdon { get; set; }

        public DateTime? lastmodifiedon { get; set; }

        public int? ssogno { get; set; }

        public string comments { get; set; }
    }
}