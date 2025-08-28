using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessDataModel.Entities.Setup
{
    public class sec_departmentsEntity: BaseEntity
    {
        #region Properties
        protected int? _id;
        public int? id
        {
            get { return _id; }
            set { _id = value; }
        }


        protected string _departmentname;

        public string departmentname
        {
            get { return _departmentname; }
            set { _departmentname = value; }
        }
        protected string _remarks;

        public string remarks
        {
            get { return _remarks; }
            set { _remarks = value; }
        }
        protected int? _tabletypeid;
        public int? tabletypeid
        {
            get { return _tabletypeid; }
            set { _tabletypeid = value; }
        }

        private int? _active;

        public int? active
        {
            get { return _active; }
            set { _active = value; }
        }
        #endregion
    }
}

