using BusinessDataModel.Entities;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.Security;
using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using DAL.Common;
using Dapper;
using RepositoryLayer.DBConnection;
using RepositoryLayer.IRepository;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;

namespace RepositoryLayer.Repository
{
    public partial class sec_userinfosRepository : Isec_userinfosRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(sec_userinfosEntity sec_userinfos, DynamicParameters param,int typeNo=0)
        {
            param.Add("@UserName", sec_userinfos.username);
            param.Add("@Password", string.IsNullOrEmpty(sec_userinfos.password) ? "" : sec_userinfos.password);
            param.Add("@EmployeeID", sec_userinfos.employeeid);

            if (typeNo == 0)
            {
                param.Add("@Id", sec_userinfos.id);
                param.Add("@FullName", sec_userinfos.fullname);
                param.Add("@UserTypeId", sec_userinfos.usertypeid);
                param.Add("@DesignationId", sec_userinfos.designationid);
                param.Add("@DepartmentId", sec_userinfos.departmentid);
                param.Add("@SectionId", sec_userinfos.sectionid);
                param.Add("@SubSectionId", sec_userinfos.subsectionid);
                param.Add("@FloorId", sec_userinfos.floorid);
                param.Add("@LineId", sec_userinfos.lineid);
                param.Add("@UnitId", sec_userinfos.unitid);
                param.Add("@CompanyId", sec_userinfos.companyid);
                param.Add("@Active", sec_userinfos.active);
                param.Add("@AccessHours", sec_userinfos.accesshours);
                param.Add("@LoginExpiredOn", sec_userinfos.loginexpiredon);
                param.Add("@CompanyPermit", sec_userinfos.companypermit);
                param.Add("@StorePermit", sec_userinfos.storepermit);

                if (!(string.IsNullOrEmpty(sec_userinfos.photo)))
                    param.Add("@Photo", sec_userinfos.photo);
                if (sec_userinfos.doj.HasValue)
                    param.Add("@Doj", sec_userinfos.doj);
                if (sec_userinfos.dob.HasValue)
                    param.Add("@Dob", sec_userinfos.dob);
                if (!(string.IsNullOrEmpty(sec_userinfos.phoneno)))
                    param.Add("@PhoneNo", sec_userinfos.phoneno);
                if (!(string.IsNullOrEmpty(sec_userinfos.email)))
                    param.Add("@Email", sec_userinfos.email);
            }
            if (!(string.IsNullOrEmpty(sec_userinfos.tokenid)))
                param.Add("@TokenID", sec_userinfos.tokenid);
            //Common

            if (sec_userinfos.userid > 0)
                param.Add("@UserId", sec_userinfos.userid);
           // if (sec_userinfos.adloginid.HasValue)
           //     param.Add("@ADLoginId", sec_userinfos.adloginid);
            if (!(string.IsNullOrEmpty(sec_userinfos.macaddress)))
                param.Add("@MacAddress", sec_userinfos.macaddress);
            if (!(string.IsNullOrEmpty(sec_userinfos.osname)))
                param.Add("@OSName", sec_userinfos.osname);
            if (!(string.IsNullOrEmpty(sec_userinfos.ipaddress)))
                param.Add("@IPAddress", sec_userinfos.ipaddress);
            if (!(string.IsNullOrEmpty(sec_userinfos.devicename)))
                param.Add("@DeviceName", sec_userinfos.devicename);


        }

        private void FillAppsParameter(sec_userinfosEntity sec_userinfos, DynamicParameters param)
        {
            param.Add("@EmployeeID", sec_userinfos.employeeid);
            if (!(string.IsNullOrEmpty(sec_userinfos.macaddress)))
                param.Add("@MacAddress", sec_userinfos.macaddress);
            if (!(string.IsNullOrEmpty(sec_userinfos.osname)))
                param.Add("@OSName", sec_userinfos.osname);
            if (!(string.IsNullOrEmpty(sec_userinfos.ipaddress)))
                param.Add("@IPAddress", sec_userinfos.ipaddress);
            if (!(string.IsNullOrEmpty(sec_userinfos.devicename)))
                param.Add("@DeviceName", sec_userinfos.devicename);


        }
        #endregion

        #region AddEdit Operation
        public string AddUpdate(sec_userinfosEntity sec_userinfos)
        {
            string returnCode = "";
            const string SP = "SEC_SA_SysUser_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_userinfos, param);
                param.Add("@CentralYesNo", 0);
                //param.Add("@IsCheck", 1);
                /*var Detail = new DataTable("tblSEC_SA_SysUser_Company_Permission");
               Detail.Columns.Add("Id");
               Detail.Columns.Add("UserId");
               Detail.Columns.Add("CompanyId");
               Detail.Columns.Add("IsDefault");
               Detail.Columns.Add("Active");
              if (sec_userinfos.companylist != null)
                   foreach (var item in sec_userinfos.companylist)
                   {
                       DataRow row = Detail.NewRow();
                       row["Id"] = item.id;
                       row["UserId"] = item.userid;
                       row["CompanyId"] = item.companyid;
                       row["IsDefault"] = item.isdefault;
                       row["Active"] = item.active;
                       Detail.Rows.Add(row);
                   }

               DataSet dsCompanyPermissionn = new DataSet("dsCompanyPermissionn");
               dsCompanyPermissionn.Tables.Add(Detail);
               param.Add("@UserCompanyPermission", (dsCompanyPermissionn == null ? null : dsCompanyPermissionn.GetXml()));*/

                returnCode = con.Query<string>(SP, param, commandType: CommandType.StoredProcedure).SingleOrDefault();
            }
            catch (Exception ex)
            {
                returnCode= ex.Message;
            }
            return returnCode;
        }

        #endregion

        #region CheckUser
        public IList<sec_userinfosEntity> ChechUser(sec_userinfosEntity sec_userinfos)
        {

            const string SP = "SEC_SA_SysUser_UserLogin";
            try
            {
                using var con = new SqlConnection(Connection.con);
                
                var param = new DynamicParameters();
                FillParameter(sec_userinfos, param,1);
                IList<sec_userinfosEntity> itemList = new List<sec_userinfosEntity>();
                using (IDataReader reader = con.ExecuteReader(SP, param, null, null, CommandType.StoredProcedure)) 
                {
                    while (reader.Read())
                    {
                        itemList.Add(new sec_userinfosEntity(reader));
                    }
                    reader.Close();
                }
                return itemList;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }

        }
        public IList<sec_userinfosEntity> AppChechUser(sec_userinfosEntity sec_userinfos)
        {

            const string SP = "SEC_SA_SysUser_UserLogin_By_EmployeeID";
            try
            {
                using var con = new SqlConnection(Connection.con);
                
                var param = new DynamicParameters();
                FillAppsParameter(sec_userinfos, param);
                IList<sec_userinfosEntity> itemList = new List<sec_userinfosEntity>();
                using (IDataReader reader = con.ExecuteReader(SP, param, null, null, CommandType.StoredProcedure)) 
                {
                    while (reader.Read())
                    {
                        itemList.Add(new sec_userinfosEntity(reader));
                    }
                    reader.Close();
                }
                return itemList;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }

        }
        #endregion

        #region GridALL
        public GridEntity<sec_userinfosEntity> GetGrid(GridOptions options,string param1)
        {
            GridEntity<sec_userinfosEntity> findList = CommonGet<sec_userinfosEntity>.GetGridData(options, "SEC_SA_SysUser_Grid", "get_grid", "ID", param1);
            findList.Items ??= new List<sec_userinfosEntity>();
            findList.Items= _ResetDataPermission(findList.Items.ToList());
            return findList;
        }
        #endregion

        #region GetByID
        public List<sec_userinfosEntity> GetByID(string id)
        {
            return _ResetDataPermission(_common.Select_Data_List_5<sec_userinfosEntity>("SEC_SA_SysUser_Grid", "get_by_id", id));
        }
        #endregion

        #region Delete

        public string Delete(sec_userinfosEntity sec_userinfos)
        {
            string returnCode = "";
            const string SP = "SEC_SA_SysUser_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_userinfos, param);
                param.Add("@IsCheck", 0);
                returnCode = con.Query<string>(SP, param, commandType: CommandType.StoredProcedure).SingleOrDefault();
            }
            catch (Exception ex)
            {
                returnCode = ex.Message;
                //throw;
            }
            return returnCode;
        }
        //public string UserWiseMenu(string Id)
        //{
        //    string returnCode = "";
        //    const string SP = "SEC_SA_User_Menu_Select_MenuPermission";
        //    try
        //    {
        //        using var con = new SqlConnection(Connection.con);
        //        var param = new DynamicParameters();

        //        param.Add("@desc1", Id);
        //        returnCode = con.Query<string>(SP, param, commandType: CommandType.StoredProcedure).FirstOrDefault();
        //    }
        //    catch (Exception ex)
        //    {

        //        throw ex;
        //    }
        //    return returnCode;
        //}
        /*public List<sec_company_userEntity> UserWiseCompany(string id)
        {
            return _common.Select_Data_List<sec_company_userEntity>("SEC_SA_SysUser_Grid", "get_user_company_permission", id);
        }*/
        public List<menu_submenu_menuactionEntity> UserWiseMenu(string id)
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("SEC_SA_User_Menu_Select_MenuPermission", "get_all_by_id", id);
        }
        public List<menu_submenu_menuactionEntity> UserWiseMenuAllCheckUncheck(string id,string type)
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("SEC_SA_User_Menu_Select_MenuPermission", "get_all_by_id_Check_Uncheck", id, type);
        }
        #endregion


        #region Get and Register User Info Check for Central Login
        public List<ApprLoginVm> GetByUserName(string userName, string employeeId)
        {
            return _common.Select_Data_List<ApprLoginVm>("SEC_SA_SysUser_Rgstr_List", "get_all_by_id", userName, employeeId);
        }

        public string RegisterUser(ApprLoginVm sec_userinfos,int tokenYesNo)
        {
            string returnCode = "";
            const string SP = "SEC_SA_SysUser_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                param.Add("@Id", sec_userinfos.Id);
                param.Add("@UserTypeId", sec_userinfos.UserTypeId);
                param.Add("@UserName", sec_userinfos.UserName);
                param.Add("@FullName", sec_userinfos.FullName);
                param.Add("@Password",string.IsNullOrEmpty( sec_userinfos.Password)?"":sec_userinfos.Password);
                param.Add("@EmployeeID", sec_userinfos.EmployeeID);
                param.Add("@Doj", sec_userinfos.Doj==DateTime.MinValue?null:sec_userinfos.Doj);
                param.Add("@Photo", string.IsNullOrEmpty(sec_userinfos.Photo) ? "" : sec_userinfos.Photo);
                /*param.Add("@PhoneNo", "");
                param.Add("@Email", "");
                param.Add("@DesignationId", 0);
                param.Add("@CompanyId", 0);
                param.Add("@UnitId int", 0);
                param.Add("@DepartmentId", 0);
                param.Add("@SectionId", 0);
                param.Add("@SubSectionId", 0);
                param.Add("@FloorId", 0);
                param.Add("@LineId", 0);
                param.Add("@CompanyPermit", 0);
                param.Add("@StorePermit", 0);
                param.Add("@AccessHours", 0);
                param.Add("@LoginExpiredOn", 0);*/
                param.Add("@TokenID", sec_userinfos.TokenID);
                param.Add("@Active", 1);

                param.Add("@CentralYesNo", tokenYesNo);

                param.Add("@UserId", sec_userinfos.Id);

                returnCode = con.Query<string>(SP, param, commandType: CommandType.StoredProcedure).SingleOrDefault();
            }
            catch (Exception ex)
            {
                returnCode = ex.Message;
                //throw;
            }
            return returnCode;
        }
        #endregion

        #region Get User Profile By Id
        public List<menu_submenu_menuactionEntity> GetUserById(string id)
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("User_Info_By_Id", "get_user_profile ", id);
        }
        #endregion


        #region CheckUserBeforeChangePassword
        public List<menu_submenu_menuactionEntity> CheckUserBeforeChangePassword(string oldPassword, string id) 
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("User_Info_By_Id", "check_user", oldPassword, id); 
        }
        #endregion

        #region ChangePassword
        public List<menu_submenu_menuactionEntity> ChangePassword(string password, string id)
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("User_Info_By_Id", "change_password", password, id);
        }
        #endregion
        #region ForgotPassword
        public List<menu_submenu_menuactionEntity> ForgotPassword(string password, string employeeId)
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("User_Info_By_Id", "reset_password", password, employeeId); 
        }
        #endregion

        #region ChangeEmail
        public List<menu_submenu_menuactionEntity> ChangeEmail(string confirmEmail, string id)
        {
            return _common.Select_Data_List<menu_submenu_menuactionEntity>("User_Info_By_Id", "change_email", confirmEmail, id);
        }
        #endregion
        #region Fair Price Canteen
        public List<dynamic> GetSalaryDeduction(int payrollid, int year, int month)
        {
            try
            {
                List<dynamic> dataList = new List<dynamic>();
                using var dbConn = new SqlConnection(Connection.master_con);
                DynamicParameters param = new DynamicParameters();
                param.Add("@PayrollId", payrollid);
                param.Add("@Year", year);
                param.Add("@Month", month);

                dataList = dbConn.Query<dynamic>("FSM_Salary_Deduction_Select", param, commandType: CommandType.StoredProcedure).ToList();
                return dataList;
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
        }
        private List<sec_userinfosEntity> _ResetDataPermission(List<sec_userinfosEntity> dataList)
        {
            dataList ??= new List<sec_userinfosEntity>();
            if (dataList.Count() > 0)
            {
                List<fsm_item_select_vm> storeList = _common.GetFSMCommonSelectByHierarchy("store", -1, 0, 0, 0);
                List<CommonDropdownEntity> companyList = _common.Select_Data_List<CommonDropdownEntity>("DropDown_Select_Common", "get_company");
                companyList ??= new List<CommonDropdownEntity>();
                dataList = (from a in dataList
                            select ResetSinglePermission(a, storeList, companyList)).ToList();
            }
            return dataList;
        }
        private sec_userinfosEntity ResetSinglePermission(sec_userinfosEntity userVm, List<fsm_item_select_vm> storeList, List<CommonDropdownEntity> companyList)
        {
            userVm.storedetails = !string.IsNullOrEmpty(userVm.storepermit) && storeList.Count()>0 ? _common.SetStringJoin((from a in storeList
                                                                                                     join b in (from q1 in userVm.storepermit.Split(',')
                                                                                                                select Convert.ToInt32(q1)).ToList() on a.value equals b
                                                                                                     select a.label).ToList()) : "";

            userVm.companydetails = !string.IsNullOrEmpty(userVm.companypermit) && companyList.Count() > 0 ? _common.SetStringJoin((from a in companyList
                                                                                                         join b in (from q1 in userVm.companypermit.Split(',').ToList()
                                                                                                                    select Convert.ToInt32(q1)).ToList() on a.value equals b
                                                                                                         select a.label).ToList()) : "";

            return userVm;
        }
        #endregion

    }
}
