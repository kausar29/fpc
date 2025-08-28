using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Data;
using System.Text;

namespace BusinessDataModel.Entities.Setup
{
    public class sec_userinfosEntity :BaseEntity
    {
        #region Properties
        protected int _id;
        public int id
        {
            get { return _id; }
            set { _id = value; }
        }
        protected int _usertypeid;

        public int usertypeid
        {
            get { return _usertypeid; }
            set { _usertypeid = value; }
        }

        protected string _username;

        public string username
        {
            get { return _username; }
            set { _username = value; }
        }
        protected string _password;

        public string password
        {
            get { return _password; }
            set { _password = value; }
        }
        protected string _fullname;

        public string fullname
        {
            get { return _fullname; }
            set { _fullname = value; }
        }
        protected string _employeeid;

        public string employeeid
        {
            get { return _employeeid; }
            set { _employeeid = value; }
        }
        protected string _photo;

        public string photo
        {
            get { return _photo; }
            set { _photo = value; }
        }
        protected DateTime? _doj;

        public DateTime? doj
        {
            get { return _doj; }
            set { _doj = value; }
        }
        protected DateTime? _dob;

        public DateTime? dob
        {
            get { return _dob; }
            set { _dob = value; }
        }
        protected string _phoneno;

        public string phoneno
        {
            get { return _phoneno; }
            set { _phoneno = value; }
        }
        protected string _email;

        public string email
        {
            get { return _email; }
            set { _email = value; }
        }
        protected int _designationid;

        public int designationid
        {
            get { return _designationid; }
            set { _designationid = value; }
        }
       
        protected int _departmentid;
        public int departmentid
        {
            get { return _departmentid; }
            set { _departmentid = value; }
        }
        protected int _sectionid;

        public int sectionid
        {
            get { return _sectionid; }
            set { _sectionid = value; }
        }
        protected int _subsectionid;

        public int subsectionid
        {
            get { return _subsectionid; }
            set { _subsectionid = value; }
        }
        protected int _floorid;

        public int floorid
        {
            get { return _floorid; }
            set { _floorid = value; }
        }
        protected int _lineid;

        public int lineid
        {
            get { return _lineid; }
            set { _lineid = value; }
        }
        protected int _unitid;

        public int unitid
        {
            get { return _unitid; }
            set { _unitid = value; }
        }
        protected int _companyid;

        public int companyid
        {
            get { return _companyid; }
            set { _companyid = value; }
        }
        private float _accesshours;

        public float accesshours
        {
            get { return _accesshours; }
            set { _accesshours = value; }
        }
        private int _loginexpiredon;

        public int loginexpiredon
        {
            get { return _loginexpiredon; }
            set { _loginexpiredon = value; }
        }
        protected string _tokenid;

        public string tokenid
        {
            get { return _tokenid; }
            set { _tokenid = value; }
        }
        private int _active;

        public int active
        {
            get { return _active; }
            set { _active = value; }
        }
        private string _dmltypename;
        public string dmltypename
        {
            get { return _dmltypename; }
            set { _dmltypename = value; }
        }

        private string _companypermit;
        public string companypermit
        {
            get { return _companypermit; }
            set { _companypermit = value; }
        }

        private string _storepermit;
        public string storepermit
        {
            get { return _storepermit; }
            set { _storepermit = value; }
        }
       
        public string companydetails { get; set; }
        public string storedetails { get; set; }

        public string macaddress { get; set; }
        public string ipaddress { get; set; }
        public string osname { get; set; }
        public string devicename { get; set; }

        #endregion

        #region Constractor
        public sec_userinfosEntity():base()
        {

        }
        public sec_userinfosEntity(IDataReader reader)
        {
            this.LoadFromReader(reader);
        }
        #endregion

        #region LoadFromReader
        private void LoadFromReader(IDataReader reader)
        {
            if (reader != null && !reader.IsClosed)
            {
                if (!reader.IsDBNull(reader.GetOrdinal("Id"))) _id = reader.GetInt32(reader.GetOrdinal("Id"));
                if (!reader.IsDBNull(reader.GetOrdinal("UserTypeId"))) _usertypeid = reader.GetInt32(reader.GetOrdinal("UserTypeId"));
                if (!reader.IsDBNull(reader.GetOrdinal("UserName"))) _username = reader.GetString(reader.GetOrdinal("UserName"));
                //if (!reader.IsDBNull(reader.GetOrdinal("Password"))) _password = reader.GetString(reader.GetOrdinal("Password"));
                if (!reader.IsDBNull(reader.GetOrdinal("FullName"))) _fullname = reader.GetString(reader.GetOrdinal("FullName"));
                if (!reader.IsDBNull(reader.GetOrdinal("EmployeeID"))) _employeeid = reader.GetString(reader.GetOrdinal("EmployeeID"));
                if (!reader.IsDBNull(reader.GetOrdinal("Photo"))) _photo = reader.GetString(reader.GetOrdinal("Photo"));
                if (!reader.IsDBNull(reader.GetOrdinal("Doj"))) _doj = reader.GetDateTime(reader.GetOrdinal("Doj"));
                if (!reader.IsDBNull(reader.GetOrdinal("Dob"))) _dob = reader.GetDateTime(reader.GetOrdinal("Dob"));
                if (!reader.IsDBNull(reader.GetOrdinal("PhoneNo"))) _phoneno = reader.GetString(reader.GetOrdinal("PhoneNo"));
                if (!reader.IsDBNull(reader.GetOrdinal("Email"))) _email = reader.GetString(reader.GetOrdinal("Email"));

                if (!reader.IsDBNull(reader.GetOrdinal("DesignationId"))) _designationid = reader.GetInt32(reader.GetOrdinal("DesignationId"));
                if (!reader.IsDBNull(reader.GetOrdinal("DepartmentId"))) _departmentid = reader.GetInt32(reader.GetOrdinal("DepartmentId"));
                if (!reader.IsDBNull(reader.GetOrdinal("SectionId"))) _sectionid = reader.GetInt32(reader.GetOrdinal("SectionId"));
                if (!reader.IsDBNull(reader.GetOrdinal("SubSectionId"))) _subsectionid = reader.GetInt32(reader.GetOrdinal("SubSectionId"));
                if (!reader.IsDBNull(reader.GetOrdinal("FloorId"))) _floorid = reader.GetInt32(reader.GetOrdinal("FloorId"));
                if (!reader.IsDBNull(reader.GetOrdinal("LineId"))) _lineid = reader.GetInt32(reader.GetOrdinal("LineId"));

                if (!reader.IsDBNull(reader.GetOrdinal("UnitId"))) _unitid = reader.GetInt32(reader.GetOrdinal("UnitId"));
                if (!reader.IsDBNull(reader.GetOrdinal("CompanyId"))) _companyid = reader.GetInt32(reader.GetOrdinal("CompanyId"));

                if (!reader.IsDBNull(reader.GetOrdinal("CompanyPermit"))) _companypermit = reader.GetString(reader.GetOrdinal("CompanyPermit"));
                if (!reader.IsDBNull(reader.GetOrdinal("StorePermit"))) _storepermit = reader.GetString(reader.GetOrdinal("StorePermit"));

               // if (!reader.IsDBNull(reader.GetOrdinal("AccessHours"))) _accesshours = reader.GetFloat(reader.GetOrdinal("AccessHours"));
              //  if (!reader.IsDBNull(reader.GetOrdinal("LoginExpiredOn"))) _loginexpiredon = reader.GetInt32(reader.GetOrdinal("LoginExpiredOn"));
                if (!reader.IsDBNull(reader.GetOrdinal("TokenID"))) _tokenid = reader.GetString(reader.GetOrdinal("TokenID"));
                if (!reader.IsDBNull(reader.GetOrdinal("Active"))) _active = reader.GetInt32(reader.GetOrdinal("Active"));
                if (!reader.IsDBNull(reader.GetOrdinal("DmlTypeName"))) _dmltypename = reader.GetString(reader.GetOrdinal("DmlTypeName"));

                if (!reader.IsDBNull(reader.GetOrdinal("ADLoginId"))) adloginid = reader.GetGuid(reader.GetOrdinal("ADLoginId"));


            }
        }
        #endregion
    }
    
    public class ApprLoginVm
    {
        public int Id { get; set; }
        public int UserTypeId { get; set; }
        public string UserName { get; set; }
        public string FullName { get; set; }
        public string EmployeeID { get; set; }
        public string Password { get; set; }
        public DateTime Doj { get; set; }
        public DateTime Dob { get; set; }
        public string Department { get; set; }
        public string Section { get; set; }
        public string TokenID { get; set; }
        public string Photo { get; set; }
        public int Active { get; set; }
    }
    public class ForgotPasswordVm
    {
        public string UserName { get; set; }
        public string OldPassword { get; set; }
        public string NewPassword { get; set; }
    }
}
