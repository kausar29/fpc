using BusinessDataModel.Entities.Security;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.Dashboard
{
    public interface IDashboardRepository
    {
        List<menu_submenu_menuactionEntity> DailyBuyerWiseLine();
        List<menu_submenu_menuactionEntity> DailyBuyerWiseTgtVSAchive();
        List<menu_submenu_menuactionEntity> DailyBuyerWiseEfficiency();
        List<menu_submenu_menuactionEntity> shipmentStatus();
        List<menu_submenu_menuactionEntity> MonthWiseOrder();



    }
}
