using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using DAL.Common;
using Dapper;
using RepositoryLayer.DBConnection;
using RepositoryLayer.Repository.SEC_Departments;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;

namespace RepositoryLayer.Repository.SEC_Departments
{
    public partial class sec_departmentsRepository : Isec_departmentsRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(sec_departmentsEntity sec_departments, DynamicParameters param)
        {
            if (sec_departments.id.HasValue)
                param.Add("@Id", sec_departments.id);
            if (!(string.IsNullOrEmpty(sec_departments.departmentname)))
                param.Add("@DepartmentName", sec_departments.departmentname);
            if (!(string.IsNullOrEmpty(sec_departments.remarks)))
                param.Add("@Remarks", sec_departments.remarks);
            //if (sec_departments.tabletypeid.HasValue)
            //    param.Add("@TableTypeId", sec_departments.tabletypeid);
            if (sec_departments.active.HasValue)
                param.Add("@Active", sec_departments.active);

            //Common Security
            if (sec_departments.userid > 0)
                param.Add("@UserId", sec_departments.userid);
            if (sec_departments.adloginid.HasValue)
                param.Add("@ADLoginId", sec_departments.adloginid);

        }
        #endregion

        #region AddEdit Operation
        public string AddUpdate(sec_departmentsEntity sec_departments)
        {
            string returnCode = "";
            const string SP = "SEC_BU_Department_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_departments, param);
                param.Add("@IsCheck", 1);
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

        #region GridALL
        public GridEntity<sec_departmentsEntity> GetGrid(GridOptions options, string param1)
        {
            return CommonGet<sec_departmentsEntity>.GetGridData(options, "SEC_BU_Department_Grid", "GET_GRID", "ID",param1);
        }
        #endregion

        #region GetByID
        public List<sec_departmentsEntity> GetByID(string id)
        {
            return _common.Select_Data_List<sec_departmentsEntity>("SEC_BU_Department_Select", "get_all_by_id", id);
        }
        #endregion

        #region Delete

        public string Delete(sec_departmentsEntity sec_departments)
        {
            string returnCode = "";
            const string SP = "SEC_BU_Department_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_departments, param);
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
        #endregion
    }
}
