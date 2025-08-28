using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.Setup
{
    public class sec_employeecategory
    {
        #region Properties
        protected int? _id;
        public int? id
        {
            get { return _id; }
            set { _id = value; }
        }

        protected string _categoryshortname;

        public string categoryshortname
        {
            get { return _categoryshortname; }
            set { _categoryshortname = value; }
        }

        public int categoryId { get; set; }


        private int? _active;

        public int? active
        {
            get { return _active; }
            set { _active = value; }
        }
        //for dropdown
        public int? value { get; set; }
        public string label { get; set; }
        #endregion
    }
}
