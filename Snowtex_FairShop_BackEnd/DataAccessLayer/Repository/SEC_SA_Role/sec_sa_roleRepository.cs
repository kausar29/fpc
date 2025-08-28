using BusinessDataModel.Entities;
using BusinessDataModel.EntityBase;
using DAL.Common;
using Dapper;
using RepositoryLayer.DBConnection;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;

namespace RepositoryLayer.Repository.SEC_SA_Role
{
    public partial class sec_sa_roleRepository : Isec_sa_roleRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(sec_sa_roleEntity sec_sa_role, DynamicParameters param)
        {
            if (sec_sa_role.id.HasValue)
                param.Add("@Id", sec_sa_role.id);
            if (!(string.IsNullOrEmpty(sec_sa_role.rolename)))
                param.Add("@RoleName", sec_sa_role.rolename);
            if (!(string.IsNullOrEmpty(sec_sa_role.remarks)))
                param.Add("@Remarks", sec_sa_role.remarks);
            if (sec_sa_role.serialno.HasValue)
                param.Add("@SerialNo", sec_sa_role.serialno);
            if (sec_sa_role.active.HasValue)
                param.Add("@Active", sec_sa_role.active);

            //Common Security
            if (sec_sa_role.userid > 0)
                param.Add("@UserId", sec_sa_role.userid);
            if (sec_sa_role.adloginid.HasValue)
                param.Add("@ADLoginId", sec_sa_role.adloginid);

        }
        #endregion

        #region AddEdit Operation
        public string AddUpdate(sec_sa_roleEntity sec_sa_role)
        {
            string returnCode = "";
            const string SP = "SEC_SA_Role_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_sa_role, param);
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
        public GridEntity<sec_sa_roleEntity> GetGrid(GridOptions options)
        {
            return CommonGet<sec_sa_roleEntity>.GetGridData(options, "SEC_SA_Role_Grid", "GET_GRID", "ID");
        }
        #endregion

        #region GetByID
        public List<sec_sa_roleEntity> GetByID(string id)
        {
            return _common.Select_Data_List<sec_sa_roleEntity>("SEC_SA_Role_Select", "get_all_by_id", id);
        }
        #endregion

        #region Delete

        public string Delete(sec_sa_roleEntity sec_sa_role)
        {
            string returnCode = "";
            const string SP = "SEC_SA_Role_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_sa_role, param);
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
