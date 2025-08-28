using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessDataModel.Entities.Security
{
    public partial class menu_submenu_menuactionEntity
    {
        public int id { get; set; }
        public string menujson { get; set; }
        public string message { get; set; }
        public string status { get; set; } 

    }
    

}
