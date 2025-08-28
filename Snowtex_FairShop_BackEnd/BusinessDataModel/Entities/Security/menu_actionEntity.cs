using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;


namespace BusinessDataModel.Entities.Security
{
    public class menu_actionEntity : BaseEntity
	{
		public int? id { get; set; }

		public int? sa_user_menuid { get; set; }

		public int? menuid { get; set; }
		public int? menu_menuactionid { get; set; }
		public int? active { get; set; }
		public string actionname { get; set; }
		public string routename { get; set; }



		
	}
}
