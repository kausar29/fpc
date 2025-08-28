using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessDataModel.Entities.Security
{
    public class menu_treeEntity: BaseEntity
    {
        public int? id { get; set; }
        public int? menuid { get; set; }
        public int? menuuserid { get; set; }
        public string menuname { get; set; }
        public string menuurl { get; set; }
        public string menuicon { get; set; }
        public int? serialno { get; set; }
        public int menurefid { get; set; }
        public int menupositionid { get; set; }
        public int? active { get; set; }

        public List<menu_subparentEntity> sub_parent { get; set; }
        public List<menu_actionEntity>  parentaction { get; set; }
    }
    
    

}
