using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessDataModel.Entities.Setup
{
    public class sec_companysEntity: BaseEntity
    {
        #region Properties
        protected int? _id;
        public int? id
        {
            get { return _id; }
            set { _id = value; }
        }
        

        protected string _companyname;

        public string shortname { get; set; }

      
        public string companyname
        {
            get { return _companyname; }
            set { _companyname = value; }
        }
        public string companycode { get; set; }
        protected string _address;

        public string address
        {
            get { return _address; }
            set { _address = value; }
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
        public int? issnowtexcompany { get; set; }
        //for dropdown
        public int? value { get; set; }
        public string label { get; set; }
        #endregion
    }
}
