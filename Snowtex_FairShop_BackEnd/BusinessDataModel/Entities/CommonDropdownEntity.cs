using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessDataModel.Entities
{
   public class CommonDropdownEntity
    {
        public int value { get; set; }
        public string label { get; set; }
        public decimal? smv { get; set; }
        public int? masterid { get; set; }
        public int? itemid { get; set; }
        public string valueString { get; set; }

    }
}
