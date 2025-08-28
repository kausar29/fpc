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

namespace RepositoryLayer.Repository.SEC_Companys
{
    public partial class sec_companysRepository: Isec_companysRepository
    {
        readonly CommonDataService _common = new CommonDataService();

        #region FillParameter
        private void FillParameter(sec_companysEntity sec_companys, DynamicParameters param)
        {
            if (sec_companys.id.HasValue)
                param.Add("@Id", sec_companys.id);
            if (!(string.IsNullOrEmpty(sec_companys.companyname)))
                param.Add("@CompanyName", sec_companys.companyname);
            if (!(string.IsNullOrEmpty(sec_companys.shortname)))
                param.Add("@ShortName", sec_companys.shortname);

            if (!(string.IsNullOrEmpty(sec_companys.companycode)))
                param.Add("@CompanyCode", sec_companys.companycode);

            if (!(string.IsNullOrEmpty(sec_companys.address)))
                param.Add("@Address", sec_companys.address);
            if (sec_companys.tabletypeid.HasValue)
                param.Add("@TableTypeId", sec_companys.tabletypeid);
            if (sec_companys.issnowtexcompany.HasValue)
                param.Add("@IsSnowtexCompany", sec_companys.issnowtexcompany);
            if (sec_companys.active.HasValue)
                param.Add("@Active", sec_companys.active);
            //Common Security
            if (sec_companys.userid > 0)
                param.Add("@UserId", sec_companys.userid);
            if (sec_companys.adloginid.HasValue)
                param.Add("@ADLoginId", sec_companys.adloginid);
        }
        #endregion

        #region AddEdit Operation
        public string AddUpdate(sec_companysEntity sec_companys)
        {
            string returnCode = "";
            const string SP = "SEC_BU_Company_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_companys, param);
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
        public GridEntity<sec_companysEntity> GetGrid(GridOptions options, string param1)
        {
            return CommonGet<sec_companysEntity>.GetGridData(options, "SEC_BU_Company_Grid", "GET_GRID", "ID", param1);
        }
        #endregion

        #region GetByID
        public List<sec_companysEntity> GetByID(string id)
        {
            return _common.Select_Data_List<sec_companysEntity>("SEC_BU_Company_Select", "get_all_by_id", id);
        }
        #endregion

        #region Delete

        public string Delete(sec_companysEntity sec_companys)
        {
            string returnCode = "";
            const string SP = "SEC_BU_Company_Insert";
            try
            {
                using var con = new SqlConnection(Connection.con);
                var param = new DynamicParameters();
                FillParameter(sec_companys, param);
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
