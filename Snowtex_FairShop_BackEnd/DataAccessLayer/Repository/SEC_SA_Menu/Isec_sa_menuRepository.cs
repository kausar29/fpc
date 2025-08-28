using System;
using System.Collections.Generic;
using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using System.Text;
using BusinessDataModel.Entities.Security;

namespace RepositoryLayer.Repository.SEC_SA_Menu
{
    public partial interface Isec_sa_menuRepository
    {
        string AddUpdate(sec_sa_menuEntity sec_sa_menu);

        string UpdateMenuUserWise(List<menu_treeEntity> menutree);
        List<sec_sa_menuEntity> GetByID(string id);
        List<menu_submenu_menuactionEntity> MenuTree(string id);
        List<menu_submenu_menuactionEntity> ExcelTableData(string id);
        List<menu_submenu_menuactionEntity> RoutePermission(string id);
        string Delete(sec_sa_menuEntity sec_sa_menu);
        GridEntity<sec_sa_menuEntity> GetGrid(GridOptions options, string param1);

        
    }
}