using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using RepositoryLayer.Repository.Dashboard;
using System.Linq;
using System.Threading.Tasks;

namespace AdminPanel.Controllers.Dashboard
{
    // [AllowAnonymous]
    [EnableCors("AllowSpecificOrigin")]
    [Route("api/Dashboard")]
    [ApiController]
   
    public class DashboardController : Controller
    {
        #region Constractor

        private readonly IDashboardRepository _dashboard_repo;
        public DashboardController(IDashboardRepository dashboard_repo)
        {
            _dashboard_repo = dashboard_repo;
        }
        #endregion

        #region DailyBuyerWiseLine

        [Authorize]
        [Route("DailyBuyerWiseLine")]
        [HttpPost]
        public async Task<IActionResult> DailyBuyerWiseLine()
        {
            var result = _dashboard_repo.DailyBuyerWiseLine().FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result.menujson });
        }
        #endregion


        #region DailyBuyerWiseTgtVSAchive

        [Authorize]
        [Route("DailyBuyerWiseTgtVSAchive")]
        [HttpPost]
        public async Task<IActionResult> DailyBuyerWiseTgtVSAchive()
        {
            var result = _dashboard_repo.DailyBuyerWiseTgtVSAchive().FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result.menujson });
        }
        #endregion

        #region DailyBuyerWiseEfficiency

        [Authorize]
        [Route("DailyBuyerWiseEfficiency")]
        [HttpPost]
        public async Task<IActionResult> DailyBuyerWiseEfficiency()
        {
            var result = _dashboard_repo.DailyBuyerWiseEfficiency().FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result.menujson });
        }
        #endregion

        #region shipmentStatus

        [Authorize]
        [Route("shipmentStatus")]
        [HttpPost]
        public async Task<IActionResult> shipmentStatus()
        {
            var result = _dashboard_repo.shipmentStatus().FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result.menujson });
        }
        #endregion

        #region MonthWiseOrder

        [Authorize]
        [Route("MonthWiseOrder")]
        [HttpPost]
        public async Task<IActionResult> MonthWiseOrder()
        {
            var result = _dashboard_repo.MonthWiseOrder().FirstOrDefault();
            await Task.Delay(1).ConfigureAwait(true);

            return Ok(new { res = result.menujson });
        }
        #endregion
    }
}
