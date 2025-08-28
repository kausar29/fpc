using BusinessDataModel.Entities.FairShopManagement.LadgerTransaction;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.LadgerTransaction
{
    public partial interface Ifsm_VoucherTypeWiseAccountAssignRepository
    {
        Task<Input_Output_Vm> AddUpdate(VoucherTypeWiseAccountAssignDatas _addDataValue);
        Task<List<FSM_BS_AccountHeadDataVm>> GetAccountHeadDatas();
        Task<List<VoucherTypeWiseAccountAssignDatasVM>> GetVoucherTypeWiseAccountAssignDatas(GridOptions obj);
    }
}
