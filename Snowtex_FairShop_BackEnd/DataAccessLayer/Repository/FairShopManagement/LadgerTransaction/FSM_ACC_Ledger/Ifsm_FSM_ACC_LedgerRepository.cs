using BusinessDataModel.Entities.FairShopManagement.LadgerTransaction;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.LadgerTransaction.FSM_ACC_Ledger
{
    public partial interface Ifsm_FSM_ACC_LedgerRepository 
    {
        Task<Input_Output_Vm> AddUpdate(PFLadgerDatas _addDataValue);
        Task<Input_Output_Vm> Delete(PFLadgerDatas _delDataValue);
        LadgerdatasVM GetByID(string id);
        Task<GridEntity<LadgerdatasVM>> GetGrid(GridOptions options, string param1);
        Task<Input_Output_Vm> uploadLedger(FSM_ACC_Ledger_Upload_Model _addDataValue);
    }
}
