using System;
using System.Collections.Generic;
using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using System.Text;
using BusinessDataModel.Entities.Security;
using BusinessDataModel.Entities;

namespace RepositoryLayer.Repository.SEC_SA_MenuAction
{
    public partial interface Isec_sa_menuactionRepository
    {
        string AddUpdate(sec_sa_menuactionEntity sec_sa_menuaction);
        List<sec_sa_menuactionEntity> GetByID(string id);
        string Delete(sec_sa_menuactionEntity sec_sa_menuaction);
        GridEntity<sec_sa_menuactionEntity> GetGrid(GridOptions options);
        List<sec_sa_menuactionEntity> GetGridInsertMenu();
        List<sec_sa_menuactionEntity> GetGridUpdateMenu(string id);
    }
}