using BusinessDataModel.Entities.Setup;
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

namespace RepositoryLayer.Repository.SEC_Unit
{
    public partial class sec_unitsRepository: Isec_unitsRepository
    {
        readonly CommonDataService _common = new CommonDataService();
        #region FillParameter
        private void FillParameter(sec_bu_unitEntity sec_Unit, DynamicParameters param)
        {
            if (sec_Unit.id.HasValue)
                param.Add("@Id", sec_Unit.id);
            if (!(string.IsNullOrEmpty(sec_Unit.unitname)))
                param.Add("@UnitName", sec_Unit.unitname);

            if (!(string.IsNullOrEmpty(sec_Unit.remarks)))
                param.Add("@Remarks", sec_Unit.remarks);
            if (sec_Unit.active.HasValue)
                param.Add("@Active", sec_Unit.active);
            //Common Security
            if (sec_Unit.userid > 0)
                param.Add("@UserId", sec_Unit.userid);
            if (sec_Unit.adloginid.HasValue)
                param.Add("@ADLoginId", sec_Unit.adloginid);
        }
        #endregion

        #region AddEdit Operation
        public string AddUpdate(sec_bu_unitEntity sec_Unit)
        {
            string returnCode = "";
            const string SP = "SEC_BU_Unit_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_Unit, param);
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
        public GridEntity<sec_bu_unitEntity> GetGrid(GridOptions options, string param1)
        {
            return CommonGet<sec_bu_unitEntity>.GetGridData(options, "SEC_BU_Unit_Grid", "GET_GRID", "ID", param1);
        }
        #endregion

        #region GetByID
        public List<sec_bu_unitEntity> GetByID(string id)
        {
            return _common.Select_Data_List<sec_bu_unitEntity>("SEC_BU_Unit_Select", "get_all_by_id", id);
        }
        #endregion

        #region Delete

        public string Delete(sec_bu_unitEntity sec_bu_unit)
        {
            string returnCode = "";
            const string SP = "SEC_BU_Unit_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_bu_unit, param);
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
