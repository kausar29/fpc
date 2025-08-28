using DAL.Common;
using RepositoryLayer.DBConnection;
using RepositoryLayer.Repository.FairShopManagement.EmployeeCreditPolicy;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.DeliveryPoint
{
    public class fsm_deliverypointRepository: Ifsm_deliverypointRepository 
    {
        private readonly IDataManager _dataManager;
        readonly CommonDataService _common = new CommonDataService();
        public fsm_deliverypointRepository(IDataManager dataManager)
        {
            _dataManager = dataManager;
        }
        private readonly string getSp = @"FSM_TRN_SecurityCheckInDeliveryPoint";
        public  async Task<List<Dictionary<string, string>>> GetFSMDeliveryItem(int? NumberType, string? MemberCardNumberOrEmpID, string? InvoiceNumber)
        {
            var Cardvalue = NumberType==1? _common.HexaDecimalToDecimal(MemberCardNumberOrEmpID): MemberCardNumberOrEmpID; 

            List<SqlParameter> parameterList = new List<SqlParameter>();
            parameterList.Add(new SqlParameter("@NumberType", NumberType));
            parameterList.Add(new SqlParameter("@MemberCardNumberOrEmpID", Cardvalue));  
            parameterList.Add(new SqlParameter("@InvoiceNumber", InvoiceNumber));

            SqlParameter[] parameters = parameterList.ToArray();
            var lst = await _dataManager.ReturnDictionaryListBySP(_dataManager.GetFairCon(), getSp, parameters);
            return new(lst);
        }
    }
}
