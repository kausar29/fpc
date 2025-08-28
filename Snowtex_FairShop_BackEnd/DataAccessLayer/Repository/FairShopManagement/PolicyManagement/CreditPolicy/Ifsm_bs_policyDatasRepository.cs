using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.EntityBase;


namespace RepositoryLayer.Repository.FairShopManagement.PolicyManagement.VoucherWiseAccDRCRAssign
{
    public partial interface Ifsm_bs_policyDatasRepository
    {
        Task<Input_Output_Vm> AddUpdate(FSM_BS_PolicyViewModel _addDataValue);
        Task<GridEntity<FSM_BS_PolicyViewModel>> GetGrid(GridOptions options, string param1);
    }
}
