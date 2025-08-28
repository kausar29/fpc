using BusinessDataModel.Entities.Security;
using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using DAL.Common;
using Dapper;
using RepositoryLayer.DBConnection;
using RepositoryLayer.Repository.SEC_Floor;
using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Text;

namespace RepositoryLayer.Repository.SEC_Floor
{
    public class sec_floorsRepository : Isec_floorsRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(sec_bu_floorEntity sec_floors, DynamicParameters param)
        {
            if (sec_floors.id.HasValue)
                param.Add("@Id", sec_floors.id);
            if (!(string.IsNullOrEmpty(sec_floors.floorname)))
                param.Add("@FloorName", sec_floors.floorname);
            if (!(string.IsNullOrEmpty(sec_floors.floornamealias1)))
                param.Add("@FloorNamealias1", sec_floors.floornamealias1);
            if (!(string.IsNullOrEmpty(sec_floors.floornamealias2)))
                param.Add("@FloorNamealias2", sec_floors.floornamealias2);
            if (!(string.IsNullOrEmpty(sec_floors.floornamealias3)))
                param.Add("@FloorNamealias3", sec_floors.floornamealias3);
            if (!(string.IsNullOrEmpty(sec_floors.remarks)))
                param.Add("@Remarks", sec_floors.remarks);

            //if (sec_departments.tabletypeid.HasValue)
            //    param.Add("@TableTypeId", sec_departments.tabletypeid);

            if (sec_floors.active.HasValue)
                param.Add("@Active", sec_floors.active);

            //Common Security
            if (sec_floors.userid > 0)
                param.Add("@UserId", sec_floors.userid);
            if (sec_floors.adloginid.HasValue)
                param.Add("@ADLoginId", sec_floors.adloginid);

        }
        #endregion

        #region AddEdit Operation
        public string AddUpdate(sec_bu_floorEntity sec_floors)
        {
            string returnCode = "";
            const string SP = "SEC_BU_Floor_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_floors, param);
                param.Add("@IsCheck", 1);
                returnCode = con.Query<string>(SP, param, commandType: CommandType.StoredProcedure).SingleOrDefault();
            }
            catch (Exception ex)
            {
                throw new Exception(ex.Message);
            }
            return returnCode;
        }

        #endregion

        #region GridALL
        public GridEntity<sec_bu_floorEntity> GetGrid(GridOptions options, string param1)
        {
            return CommonGet<sec_bu_floorEntity>.GetGridData(options, "SEC_BU_Floor_Grid", "GET_GRID", "ID", param1);
        }
        #endregion

        #region GetByID
        public List<sec_bu_floorEntity> GetByID(string id)
        {
            return _common.Select_Data_List<sec_bu_floorEntity>("SEC_BU_Floor_Select", "get_all_by_id", id);
        }
        #endregion

        #region Delete

        public string Delete(sec_bu_floorEntity sec_floors)
        {
            string returnCode = "";
            const string SP = "SEC_BU_Floor_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_floors, param);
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
