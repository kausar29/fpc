
using System;
using System.Threading.Tasks;
using BusinessDataModel.Kafka;
using Microsoft.AspNetCore.Mvc;

using RepositoryLayer.Repository.KafKa;

namespace AdminPanel.Controllers.KafKa
{
    [Route("api/[controller]")]
    [ApiController]
    public class ConsumerController : ControllerBase
    {
        #region Constractor
        private readonly IConsumerRepository _rptry_Apps;
        public ConsumerController(IConsumerRepository rptry_Apps)
        {
            _rptry_Apps = rptry_Apps;
        }
        #endregion

        [HttpPost("getData")]
        public async Task<IActionResult> GetData(CustomModel objData)
        {
            return Ok(_rptry_Apps.GetData(objData).Result);
        }

    }
}
