using BusinessDataModel.Entities.Security;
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


namespace RepositoryLayer.Repository.SEC_SA_MenuPosition
{
    public partial class sec_sa_menupositionRepository : Isec_sa_menupositionRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(sec_sa_menupositionEntity sec_sa_menuposition, DynamicParameters param)
        {
            if (sec_sa_menuposition.id.HasValue)
                param.Add("@Id", sec_sa_menuposition.id);
            if (!(string.IsNullOrEmpty(sec_sa_menuposition.menupositionname)))
                param.Add("@MenuPositionName", sec_sa_menuposition.menupositionname);

            if (sec_sa_menuposition.active.HasValue)
                param.Add("@Active", sec_sa_menuposition.active);

            //Common Security
            if (sec_sa_menuposition.userid > 0)
                param.Add("@UserId", sec_sa_menuposition.userid);
            if (sec_sa_menuposition.adloginid.HasValue)
                param.Add("@ADLoginId", sec_sa_menuposition.adloginid);

        }
        #endregion

        #region AddEdit Operation
        public string AddUpdate(sec_sa_menupositionEntity sec_sa_menuposition)
        {
            string returnCode = "";
            const string SP = "SEC_SA_Menu_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_sa_menuposition, param);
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
        public GridEntity<sec_sa_menupositionEntity> GetGrid(GridOptions options)
        {
            return CommonGet<sec_sa_menupositionEntity>.GetGridData(options, "SEC_SA_Menu_Grid", "GET_GRID", "ID");
        }
        

       
        #endregion

        #region GetByID
        public List<sec_sa_menupositionEntity> GetByID(string id)
        {
            return _common.Select_Data_List<sec_sa_menupositionEntity>("SEC_SA_Menu_Select", "get_all_by_id", id);
        }
        #endregion

        #region Delete

        public string Delete(sec_sa_menupositionEntity sec_sa_menuposition)
        {
            string returnCode = "";
            const string SP = "SEC_SA_Menu_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_sa_menuposition, param);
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
