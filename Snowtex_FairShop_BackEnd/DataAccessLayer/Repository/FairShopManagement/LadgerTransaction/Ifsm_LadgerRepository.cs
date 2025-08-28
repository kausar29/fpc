using BusinessDataModel.Entities.FairShopManagement.LadgerTransaction;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.LadgerTransaction
{
    public partial interface Ifsm_LadgerRepository
    {
        Task<Input_Output_Vm> AddUpdate(PFLadgerDatas _addDataValue);
        Task<List<AccountAssignDatasVM>> GetAccountAssignDatas(int Id);
        Task<List<CompanyData>> GetCompanyData();
        Task<List<LadgerdatasVM>> GetLadgerDatas(string VoucherNo);
        Task<List<VoucherTypeDatasVM>> GetVoucherTypeDatas();
    }
}
